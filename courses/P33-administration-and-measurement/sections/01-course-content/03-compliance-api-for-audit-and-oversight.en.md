# 1.3 — Compliance API for audit and oversight

- **Source:** https://anthropic-partners.skilljar.com/administration-and-measurement/486621

---

HERO

LESSON 3 OF 6 · ADMINISTRATION AND MEASUREMENT

## The only surface that captures what was discussed

By the end of this lesson, you will be able to explain what the Compliance API covers, who can access it, and how to enable it when a client's legal or security team asks.

TOPIC 1

What it captures

## The only mechanism that gives you the conversation.

Every other surface in the observability stack captures metadata. The Compliance API captures content. That is what makes it the right tool for e-discovery, DLP integration, and legal hold.

When a client's legal team sends over a data governance questionnaire or an e-discovery request lands on the security team's desk, the Compliance API is the surface they are asking about. It is also the only mechanism with up to six-year retention and a targeted legal hold capability.

What you get

Conversation content and audit events

Programmatic access to chat inputs, outputs, file uploads, and activity feed events. This is the only mechanism in the stack where chat content is available. All other surfaces capture metadata only.

Retention

Up to six years, configurable

Enterprise plans default to indefinite retention. Custom windows are available from 1 day to indefinite. Legal hold preserves content past the standard retention window for specific users or conversations.

Access

Primary Owner only

Only the Primary Owner can enable the Compliance API and create access keys. Owners cannot access this surface. Conversation content requires the highest level of authorization.

Use cases

Four standard integrations

**SIEM** — route activity events to Splunk, Microsoft Sentinel, or any OTLP backend via `GET /v1/organizations/{id}/audit-events`. Available on Enterprise and Platform. **DLP / CASB** — connect Nightfall, Microsoft Purview, or Symantec to the conversations endpoint (`GET /v1/organizations/{id}/conversations`) for content scanning. Enterprise only. **eDiscovery** — targeted retrieval by user ID or conversation ID (`GET …/conversations/{conversation_id}`) for review in Relativity or Exterro. Enterprise only. **AI security posture** — newer category of tools that assess Claude usage patterns and flag behavioral risk using the same endpoints.

The model is a shared interface: the customer's security team and their security vendors access the same Compliance API endpoints, surfaced within tools the client already operates. Anthropic supports **28+ security vendor integrations** across these four categories — spanning SIEM platforms, DLP and CASB tools, eDiscovery platforms, and AI security posture solutions. For clients asking "does this work with our existing stack?", the answer for most enterprise environments is yes.

Working rule

Compliance API tells you **what was discussed.** OTel tells you **what was executed.** Audit logs capture **admin events.** The Analytics API is a separate surface — it covers adoption and usage signals (DAU, seat utilization, spend), not conversation content. Do not conflate it with the Compliance API in a client security review.

Next: **The observability stack**

TOPIC 2

Back: **What it captures**

The observability stack

## Same question. Five different answers.

Each mechanism answers a different question. Flip each card to see what the other four surfaces cover and where they stop.

Card 1: Audit Logs

Admin events

Audit Logs

180-day window

Flip to see coverage ›

What it covers

Sign-ins, project and file events, member changes, admin setting changes. Exported as CSV from Organization settings. **Does not contain conversation content.** Access: Owners and Primary Owners. Retention: 180-day rolling window.

Card 2: Admin API

Org management

Admin API

Programmatic control

Flip to see coverage ›

What it covers

User provisioning, workspace management, API keys, and spend limits. For managing the org, not reviewing activity. **Does not contain conversation content.** Access: Primary Owners and Owners. Available for Console and API organizations today.

Card 3: OTel

What was executed

OTel

Opt-in stream

Flip to see coverage ›

What it covers

Every tool call, bash command, MCP invocation, and API request. Real-time OTLP stream to Splunk, Datadog, or any OTLP backend. **Does not capture conversation content.** Requires opt-in via MDM config or environment variable.

Card 4: Analytics

Adoption signals

Analytics

Daily snapshots

Flip to see coverage ›

What it covers

Aggregated adoption, seat utilization, feature usage, and spend. No individual conversation or activity content. Access: Primary Owners and Owners via admin dashboard and programmatic API. Best for readouts and expansion decisions.

Next: **Enabling the API**

TOPIC 3

Back: **The observability stack**

Enabling the API

## One setting. Three paths to configure it.

The Compliance API is off by default. How you enable it depends on whether the client is on an Enterprise plan or the Claude Platform. Either way, the Primary Owner can do it without engineering support.

Enterprise Plan

Claude Platform

Pre-launch Checklist

Panel 1: Enterprise Plan

01

Claude Enterprise plan

Primary Owners enable the Compliance API from the organization settings. No engineering work required. Access keys are created per integration and can be rotated or revoked from the same screen.

Enablement steps

- Navigate to **Organization settings › API**

- Click **Enable** under Compliance API

- Click **+ Create key** to generate a compliance access key

- Copy and store the key securely. It is shown once.

**Scope keys to the integration that needs them.** Create a separate key for each DLP tool, SIEM, or e-discovery platform. This limits blast radius if a key needs to be rotated.

Panel 2: Claude Platform

02

Claude Platform (API customers)

Claude Platform admins enable the Compliance API from within the platform console. Full setup instructions and endpoint documentation are in the Compliance API guide on the platform docs site.

Reference

- Platform docs: **platform.claude.com/docs/en/manage-claude/compliance-api**

- API reference: **platform.claude.com/docs/en/api/compliance**

**Access required.** The platform docs require a platform login. For client engagements, confirm whether the client is on Enterprise or Platform before directing them to enablement steps. The workflow differs.

Panel 3: Pre-launch Checklist

03

Pre-launch compliance checklist

Compliance API setup belongs in the pre-launch phase alongside SSO and user provisioning. These are the items to confirm before the deployment goes live.

Checklist items

- Compliance API enabled and access key created

- Audit log access confirmed via Organization settings › Data and Privacy

- Data retention policy documented and configured

- Legal hold process agreed with legal and compliance teams

- DLP or SIEM integration wired if required by security policy

**Do not skip this during kickoff.** Clients who complete compliance setup before go-live avoid the slower remediation path of pulling historical data after an incident or audit request arrives.

Next: **Routing client asks**

TOPIC 4: SCORED SCENARIO

Back: **Enabling the API**

Scenario · Routing compliance asks

## Four client asks. One right surface each.

Four decisions. Each maps to a specific mechanism. Get the routing right and the client gets a fast answer. Get it wrong and you spend a week chasing data from the wrong surface. Eight points total.

Simulation

Compliance review · Four decisions

The client's security and legal teams have four requests. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you.

Score · **0** / 8

STEP 1

1

Decision 1 of 4 · HR investigation request

Legal requests access to a specific employee's conversations over the last 90 days for an HR investigation. **Which surface do you direct them to?**

Choose your move

A

Export audit logs from Organization settings

Audit logs contain event metadata including sign-ins, project events, and admin changes. This is available to Owners without any additional setup.

Select

B

Pull from the Compliance API using the employee's user ID

The Compliance API provides programmatic access to conversation content. This is the only mechanism that includes what was actually said.

Select

C

Query the OTel SIEM feed for that user's session events

OTel captures session events, tool calls, and activity metadata tied to a user identity. The SIEM has 90 days of event data for this user.

Select

STEP 2

2

Decision 2 of 4 · Real-time security alerting

The security team wants real-time alerts when a developer runs a bash command from Claude Code. **Which architecture supports that?**

Choose your move

A

Poll the Compliance API every five minutes for new tool events

The Compliance API captures activity feed events. With frequent polling, you can get close to near-real-time detection of bash activity.

Select

B

Configure OTel with OTEL_LOG_TOOL_DETAILS=1, route to SIEM

OTel is the real-time execution feed. With OTEL_LOG_TOOL_DETAILS enabled, every bash command is captured as an event and streams to the SIEM immediately.

Select

C

Export audit logs weekly and flag bash events during the review

Weekly audit log reviews are manageable and give security a regular cadence for checking on tool usage without adding new infrastructure.

Select

STEP 3

3

Decision 3 of 4 · Legal hold request

Legal needs to preserve all of an employee's conversations through Claude Code and Claude.ai for a potential three-year hold related to an ongoing investigation. **What do you configure?**

Choose your move

A

Set the org-wide data retention window to three years in admin settings

Custom Data Retention Controls let you configure retention from 1 day to indefinite. Setting it to three years ensures all org data is retained for the required period.

Select

B

Enable legal hold for that user via the Compliance API

The Compliance API supports targeted legal hold, which preserves content for specific users or conversations regardless of the standard retention policy.

Select

C

Download the audit log CSV now and archive it externally

Getting a point-in-time export and archiving it externally means legal has the data regardless of what happens to the retention policy later.

Select

STEP 4

4

Decision 4 of 4 · DLP monitoring

The compliance team asks how to monitor Claude conversations for PII being shared with the system. **How do you set that up?**

Choose your move

A

Connect a DLP tool via the Compliance API

The Compliance API gives DLP tools programmatic access to conversation content. Compliance API integrations are available for common security platforms.

Select

B

Route OTel events to the SIEM and scan for PII patterns there

OTel events include user identity attributes like email and session ID. A SIEM rule watching for PII patterns in those attributes gives real-time alerting without a Compliance API integration.

Select

C

Review the Analytics API daily for unusual usage spikes

Unusual spikes in token usage or session volume can sometimes signal that sensitive data is being processed at higher-than-normal volumes.

Select

/cs-sim-steps SCORE PANEL

Debrief

0 / 8

The path you took

Run the scenario again

/cs-sim

Next: **From ask to active feed**

TOPIC 5

Back: **Routing compliance asks**

The enablement path

## From a compliance ask to an active feed.

Most clients arrive at the Compliance API through a security review, an e-discovery request, or a data governance policy. The path from "we need this" to "the feed is running" has five steps.

1

Identify the requirement

E-discovery, DLP, legal hold, or SIEM integration? Each drives a slightly different configuration. Get this clear before opening the admin console. Coming in without knowing which integration is being wired will cost you a second call.

2

Confirm Primary Owner access

Only the Primary Owner can enable the Compliance API. Owners cannot. Make sure you have the right person on the call before the enablement session. An Owner who tries to complete this step will not see the option in their settings.

3

Enable in Organization settings

Navigate to **Organization Settings › API**. Click Enable under Compliance API. This takes under a minute and does not require engineering support.

4

Create a compliance access key

Click **+ Create key**. Create a separate key for each integration. Keys are shown once; store them securely. If a key needs to be rotated, return to the same screen and issue a new one without affecting other integrations.

5

Wire to the integration

DLP tool, SIEM, or e-discovery platform. Compliance API integrations are available for common security platforms. For custom builds, full endpoint documentation is in the Claude Platform docs.

LESSON CLOSE LESSON 3 OF 6 COMPLETE The Compliance API has one job. *Know when to use it.* You know what the Compliance API captures, how it fits within the five-mechanism observability stack, and the steps to enable it for a client. The distinction that will come up in every security review: **only the Compliance API includes conversation content.** Everything else captures metadata. UP NEXT · LESSON 4 OpenTelemetry pipeline setup OTel is the real-time execution feed. Lesson 4 covers the three exporter paths, org-wide deployment via managed-settings, and the key metrics your clients will want in their dashboards.
