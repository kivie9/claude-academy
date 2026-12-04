# 1.5 — Audit logs and querying
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486623
- **Bản tiếng Anh nguyên gốc:** [`05-audit-logs-and-querying.en.md`](./05-audit-logs-and-querying.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 5 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Audit logs answer a different question.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you will be able to explain what audit logs capture, distinguish them from OTel and the Compliance API, and pick the right access pattern for each client scenario.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: What audit logs capture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What they capture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The admin event record. Not the conversation record.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a client asks "can you show me who logged in and changed the API key settings last week," audit logs are the answer. When they ask "can you show me what a developer said to Claude," they are not.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs record the administrative life of the organization: who joined, who changed settings, who created a project. They are available to all Owners and Primary Owners as a CSV export with no additional setup or API key required.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Event categories

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sign-ins, member changes, admin settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 33 recorded event types covering sign-ins, project and file events, member additions and removals, and admin setting changes. Nothing at the conversation or tool-call level.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Retention

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 180-day rolling window

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Older events are removed automatically. If a client needs events older than 180 days, they should have been exporting regularly or routing admin events through their OTel SIEM pipeline from the point it was enabled.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who can access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Owners and Primary Owners

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No API key or additional setup required. Downloaded as CSV from **Organization settings › Data and Privacy.** Any Owner can pull the export without involving engineering.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What they don't contain

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No conversation content, no tool calls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No conversation text, no tool call detail, no bash commands, no prompt or response text. For conversation content, use the Compliance API. For tool execution events, use OTel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs answer **"what changed in the org."** OTel answers **"what was executed."** Compliance API answers **"what was discussed."**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Access patterns**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: Three access patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **What they capture**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Access patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One source. Three ways to reach it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The right access pattern depends on the scenario: a one-off request, a programmatic pull with date or user filtering, or a real-time SIEM feed. Each tab covers when to use it and where it stops.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CSV export (one-off)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compliance API (programmatic)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel / SIEM (real-time)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 1: CSV export

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CSV export

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The fastest path for one-off requests. An Owner downloads a full 180-day CSV from Organization settings. No API key required. Nothing to configure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A security review asking for sign-in history or admin change records
> - A one-time governance question from legal or compliance
> - An ad-hoc check on who changed settings or provisioned users

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The export covers the full 180-day window with no date filter.** For targeted queries by user, date range, or event type, parse the CSV locally or use the Compliance API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 2: Compliance API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compliance API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API returns audit events alongside conversation data in a single programmatic interface. Use it when you need targeted queries: specific user, specific event type, or a date range beyond the 180-day CSV window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Legal needs 18 months of a specific user's activity for a regulatory audit
> - Compliance needs to query sign-in failures by date range
> - Security needs to confirm whether a specific admin setting was changed and by whom

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Requires Compliance API to be enabled and a Primary Owner access key.** Full endpoint documentation is at platform.claude.com/docs/en/manage-claude/compliance-api. Covered in Lesson 7.3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 3: OTel / SIEM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel / SIEM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel streams admin-equivalent events (permission mode changes, MCP server connections, auth events) alongside tool execution events in the same OTLP feed. If the client's SIEM is already receiving OTel data, real-time alerting on these events requires no separate export.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Security team needs real-time alerts when a permission mode is changed
> - SIEM already connected to the OTel pipeline from Lesson 7.4
> - Client wants unified visibility across tool execution and admin events in one dashboard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **OTel only captures events from the point the pipeline was enabled.** It does not backfill historical data. For anything before the pipeline went live, use the CSV export or Compliance API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Audit logs vs OTel**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Audit logs vs OTel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Access patterns**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Same platform. Different data. Different questions.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Both surfaces capture signals about what happened in the org. What they contain is different, and where each stops matters. Flip to see coverage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: Audit logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin changes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 180-day CSV, no setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What they answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who joined, left, or changed settings. Sign-in history. Project creation and deletion. Admin config changes. Available instantly to any Owner. **Stops at:** tool calls, bash commands, conversation content, and events older than 180 days.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: OTel stream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Execution events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel stream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opt-in, real-time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it answers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every tool call, bash command, MCP invocation, permission mode change, and API request in real time. No 180-day limit; retention set by the SIEM. **Stops at:** org-level admin changes not in the event schema, events before the pipeline was enabled, and conversation content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Access pattern scenario**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Scored simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Audit logs vs OTel**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Access pattern decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three requests. Pick the right surface each time.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Three client asks. The wrong surface either has the wrong data or the wrong delivery model. Six points total.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Access patterns · Three decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A client's security and legal teams each have a request. **Click a card to commit to a choice.** Choices lock, consequences land, and the score tracks with you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0 / 6**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1: Bash commands from last week

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · Developer activity request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer asks for a record of all bash commands run via Claude Code over the past week. **Which surface has that data?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Export audit logs from Organization settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs cover 180 days of org-level events and are available without any additional setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Query the OTel SIEM feed for that user's tool events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With OTEL_LOG_TOOL_DETAILS=1 enabled, every bash command is captured as a structured event in the SIEM. Filter by user and date range.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pull activity events from the Compliance API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API captures activity feed events and supports filtering by user. It includes session activity and can be queried programmatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2: 18 months of conversation history

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 3 · Regulatory audit request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Legal needs 18 months of a specific employee's Claude conversations for a regulatory audit. **Which surface can provide that?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Export audit logs covering the 18-month period

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs capture org-level events and are available as a CSV export covering up to 180 days of history.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pull from the Compliance API with a user ID and date range filter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API provides access to conversation content with up to six-year retention. It supports filtering by user and date range for targeted pulls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Query the OTel SIEM feed for that user over the full 18 months

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The SIEM has been running for 18 months and retains all OTel events. Filter by user identity to find all relevant activity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3: Real-time alerts on permission changes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 3 · Real-time security alerting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The security team wants Slack alerts within 60 seconds whenever a developer switches Claude Code from the default permission mode to bypass mode. **Which architecture supports that?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set up a daily audit log review and flag permission changes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A daily automated export and review would catch permission changes within 24 hours. This is manageable with a simple script.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write a webhook that polls the Compliance API every minute

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API captures activity events including permission changes. A one-minute polling interval would detect changes within 60 seconds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create a SIEM rule on the claude_code.permission_mode_changed OTel event

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel streams permission_mode_changed as a log event in real time. A SIEM rule triggers a Slack alert within seconds of the event arriving.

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
> LESSON CLOSE LESSON 5 OF 6 COMPLETE Three surfaces. *Three different questions.* You know what audit logs contain, how their 180-day window shapes what they can answer, and when to reach for the CSV export versus the Compliance API versus the OTel SIEM feed. The pattern that comes up most in client engagements: **audit logs handle governance questions; OTel handles execution questions; Compliance API handles content questions.** Each has a lane. UP NEXT · LESSON 6 Cost monitoring, attribution, and spend controls Lesson 6 covers the three visibility layers for spend data, how the cost.usage metric drives attribution across teams, and how to configure spend limits through the Admin API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
