# 1.3 — Compliance API for audit and oversight
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486621
- **Bản tiếng Anh nguyên gốc:** [`03-compliance-api-for-audit-and-oversight.en.md`](./03-compliance-api-for-audit-and-oversight.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The only surface that captures what was discussed
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you will be able to explain what the Compliance API covers, who can access it, and how to enable it when a client's legal or security team asks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it captures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The only mechanism that gives you the conversation.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every other surface in the observability stack captures metadata. The Compliance API captures content. That is what makes it the right tool for e-discovery, DLP integration, and legal hold.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a client's legal team sends over a data governance questionnaire or an e-discovery request lands on the security team's desk, the Compliance API is the surface they are asking about. It is also the only mechanism with up to six-year retention and a targeted legal hold capability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What you get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Conversation content and audit events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Programmatic access to chat inputs, outputs, file uploads, and activity feed events. This is the only mechanism in the stack where chat content is available. All other surfaces capture metadata only.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Retention

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Up to six years, configurable

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise plans default to indefinite retention. Custom windows are available from 1 day to indefinite. Legal hold preserves content past the standard retention window for specific users or conversations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Primary Owner only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only the Primary Owner can enable the Compliance API and create access keys. Owners cannot access this surface. Conversation content requires the highest level of authorization.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use cases

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Four standard integrations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **SIEM** — route activity events to Splunk, Microsoft Sentinel, or any OTLP backend via `GET /v1/organizations/{id}/audit-events`. Available on Enterprise and Platform. **DLP / CASB** — connect Nightfall, Microsoft Purview, or Symantec to the conversations endpoint (`GET /v1/organizations/{id}/conversations`) for content scanning. Enterprise only. **eDiscovery** — targeted retrieval by user ID or conversation ID (`GET …/conversations/{conversation_id}`) for review in Relativity or Exterro. Enterprise only. **AI security posture** — newer category of tools that assess Claude usage patterns and flag behavioral risk using the same endpoints.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The model is a shared interface: the customer's security team and their security vendors access the same Compliance API endpoints, surfaced within tools the client already operates. Anthropic supports **28+ security vendor integrations** across these four categories — spanning SIEM platforms, DLP and CASB tools, eDiscovery platforms, and AI security posture solutions. For clients asking "does this work with our existing stack?", the answer for most enterprise environments is yes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compliance API tells you **what was discussed.** OTel tells you **what was executed.** Audit logs capture **admin events.** The Analytics API is a separate surface — it covers adoption and usage signals (DAU, seat utilization, spend), not conversation content. Do not conflate it with the Compliance API in a client security review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The observability stack**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **What it captures**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The observability stack

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Same question. Five different answers.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each mechanism answers a different question. Flip each card to see what the other four surfaces cover and where they stop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: Audit Logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit Logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 180-day window

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it covers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sign-ins, project and file events, member changes, admin setting changes. Exported as CSV from Organization settings. **Does not contain conversation content.** Access: Owners and Primary Owners. Retention: 180-day rolling window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: Admin API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Org management

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Programmatic control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it covers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User provisioning, workspace management, API keys, and spend limits. For managing the org, not reviewing activity. **Does not contain conversation content.** Access: Primary Owners and Owners. Available for Console and API organizations today.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 3: OTel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What was executed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opt-in stream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it covers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every tool call, bash command, MCP invocation, and API request. Real-time OTLP stream to Splunk, Datadog, or any OTLP backend. **Does not capture conversation content.** Requires opt-in via MDM config or environment variable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 4: Analytics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption signals

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Analytics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Daily snapshots

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it covers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Aggregated adoption, seat utilization, feature usage, and spend. No individual conversation or activity content. Access: Primary Owners and Owners via admin dashboard and programmatic API. Best for readouts and expansion decisions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Enabling the API**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The observability stack**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enabling the API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One setting. Three paths to configure it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Compliance API is off by default. How you enable it depends on whether the client is on an Enterprise plan or the Claude Platform. Either way, the Primary Owner can do it without engineering support.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise Plan

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Platform

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pre-launch Checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 1: Enterprise Plan

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Enterprise plan

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Primary Owners enable the Compliance API from the organization settings. No engineering work required. Access keys are created per integration and can be rotated or revoked from the same screen.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enablement steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Navigate to **Organization settings › API**
> - Click **Enable** under Compliance API
> - Click **+ Create key** to generate a compliance access key
> - Copy and store the key securely. It is shown once.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scope keys to the integration that needs them.** Create a separate key for each DLP tool, SIEM, or e-discovery platform. This limits blast radius if a key needs to be rotated.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 2: Claude Platform

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Platform (API customers)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Platform admins enable the Compliance API from within the platform console. Full setup instructions and endpoint documentation are in the Compliance API guide on the platform docs site.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reference

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Platform docs: **platform.claude.com/docs/en/manage-claude/compliance-api**
> - API reference: **platform.claude.com/docs/en/api/compliance**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Access required.** The platform docs require a platform login. For client engagements, confirm whether the client is on Enterprise or Platform before directing them to enablement steps. The workflow differs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 3: Pre-launch Checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pre-launch compliance checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compliance API setup belongs in the pre-launch phase alongside SSO and user provisioning. These are the items to confirm before the deployment goes live.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Checklist items

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Compliance API enabled and access key created
> - Audit log access confirmed via Organization settings › Data and Privacy
> - Data retention policy documented and configured
> - Legal hold process agreed with legal and compliance teams
> - DLP or SIEM integration wired if required by security policy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Do not skip this during kickoff.** Clients who complete compliance setup before go-live avoid the slower remediation path of pulling historical data after an incident or audit request arrives.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Routing client asks**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: SCORED SCENARIO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Enabling the API**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Routing compliance asks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four client asks. One right surface each.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four decisions. Each maps to a specific mechanism. Get the routing right and the client gets a fast answer. Get it wrong and you spend a week chasing data from the wrong surface. Eight points total.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compliance review · Four decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client's security and legal teams have four requests. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you.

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
> Decision 1 of 4 · HR investigation request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Legal requests access to a specific employee's conversations over the last 90 days for an HR investigation. **Which surface do you direct them to?**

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
> Audit logs contain event metadata including sign-ins, project events, and admin changes. This is available to Owners without any additional setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pull from the Compliance API using the employee's user ID

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API provides programmatic access to conversation content. This is the only mechanism that includes what was actually said.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Query the OTel SIEM feed for that user's session events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel captures session events, tool calls, and activity metadata tied to a user identity. The SIEM has 90 days of event data for this user.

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
> Decision 2 of 4 · Real-time security alerting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The security team wants real-time alerts when a developer runs a bash command from Claude Code. **Which architecture supports that?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Poll the Compliance API every five minutes for new tool events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API captures activity feed events. With frequent polling, you can get close to near-real-time detection of bash activity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure OTel with OTEL_LOG_TOOL_DETAILS=1, route to SIEM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel is the real-time execution feed. With OTEL_LOG_TOOL_DETAILS enabled, every bash command is captured as an event and streams to the SIEM immediately.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Export audit logs weekly and flag bash events during the review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Weekly audit log reviews are manageable and give security a regular cadence for checking on tool usage without adding new infrastructure.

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
> Decision 3 of 4 · Legal hold request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Legal needs to preserve all of an employee's conversations through Claude Code and Claude.ai for a potential three-year hold related to an ongoing investigation. **What do you configure?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set the org-wide data retention window to three years in admin settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom Data Retention Controls let you configure retention from 1 day to indefinite. Setting it to three years ensures all org data is retained for the required period.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enable legal hold for that user via the Compliance API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API supports targeted legal hold, which preserves content for specific users or conversations regardless of the standard retention policy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Download the audit log CSV now and archive it externally

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Getting a point-in-time export and archiving it externally means legal has the data regardless of what happens to the retention policy later.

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
> Decision 4 of 4 · DLP monitoring

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The compliance team asks how to monitor Claude conversations for PII being shared with the system. **How do you set that up?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connect a DLP tool via the Compliance API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Compliance API gives DLP tools programmatic access to conversation content. Compliance API integrations are available for common security platforms.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Route OTel events to the SIEM and scan for PII patterns there

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel events include user identity attributes like email and session ID. A SIEM rule watching for PII patterns in those attributes gives real-time alerting without a Compliance API integration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Review the Analytics API daily for unusual usage spikes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Unusual spikes in token usage or session volume can sometimes signal that sensitive data is being processed at higher-than-normal volumes.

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
> Next: **From ask to active feed**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Routing compliance asks**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The enablement path

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## From a compliance ask to an active feed.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most clients arrive at the Compliance API through a security review, an e-discovery request, or a data governance policy. The path from "we need this" to "the feed is running" has five steps.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identify the requirement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> E-discovery, DLP, legal hold, or SIEM integration? Each drives a slightly different configuration. Get this clear before opening the admin console. Coming in without knowing which integration is being wired will cost you a second call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Confirm Primary Owner access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only the Primary Owner can enable the Compliance API. Owners cannot. Make sure you have the right person on the call before the enablement session. An Owner who tries to complete this step will not see the option in their settings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enable in Organization settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Navigate to **Organization Settings › API**. Click Enable under Compliance API. This takes under a minute and does not require engineering support.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create a compliance access key

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Click **+ Create key**. Create a separate key for each integration. Keys are shown once; store them securely. If a key needs to be rotated, return to the same screen and issue a new one without affecting other integrations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Wire to the integration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> DLP tool, SIEM, or e-discovery platform. Compliance API integrations are available for common security platforms. For custom builds, full endpoint documentation is in the Claude Platform docs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 3 OF 6 COMPLETE The Compliance API has one job. *Know when to use it.* You know what the Compliance API captures, how it fits within the five-mechanism observability stack, and the steps to enable it for a client. The distinction that will come up in every security review: **only the Compliance API includes conversation content.** Everything else captures metadata. UP NEXT · LESSON 4 OpenTelemetry pipeline setup OTel is the real-time execution feed. Lesson 4 covers the three exporter paths, org-wide deployment via managed-settings, and the key metrics your clients will want in their dashboards.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
