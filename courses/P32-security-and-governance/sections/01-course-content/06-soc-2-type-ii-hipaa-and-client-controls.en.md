# 1.6 — SOC 2 Type II, HIPAA, and client controls

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486618

---

═══ HERO ═══

LESSON 6 OF 6 · SECURITY AND GOVERNANCE

## Anthropic provides the compliance floor, your client builds on top

By the end of this lesson, you can answer a client security questionnaire, direct them to the right compliance artifacts, and explain where Anthropic's responsibility ends and the client's begins.

═══ SECTION 1: THE CERTIFICATION STACK ═══

The certification stack

## SOC 2 Type II is the baseline. The full stack covers more ground than most clients expect.

Anthropic holds SOC 2 Type 2, ISO 27001:2022, ISO 27017, ISO 27018, CSA STAR Level 2, UK Cyber Essentials, HIPAA (BAA available), FedRAMP High (Claude for Government), GDPR, NIST 800-171, and ISO 42001:2023. All artifacts including reports, attestation letters, and questionnaire responses are available at trust.anthropic.com.

Security

SOC 2 Type 2, ISO 27001:2022

Annually audited security infrastructure controls. The baseline any enterprise client will ask for.

**How to answer:** "Yes, both, audited annually," then point to trust.anthropic.com for the current reports. This is the question every questionnaire opens with.

Cloud and privacy

ISO 27017, ISO 27018, CSA STAR Level 2

Cloud-specific controls and privacy protections for data processed in cloud environments.

**How to answer:** these cover the cloud-and-privacy line items a thorough security team adds beyond SOC 2. Same move, direct them to the trust center for attestations.

Regulated industries

HIPAA (BAA available), FedRAMP High, GDPR

Framework-specific compliance. FedRAMP High is specific to Claude for Government, not standard Enterprise plans.

**The caveat to flag:** FedRAMP High applies to Claude for Government, not standard Enterprise. If a client asks about FedRAMP, confirm which product they need before quoting coverage.

Standards

NIST 800-171, ISO 42001:2023

Government contractor requirements and AI management systems. ISO 42001 is the AI-specific certification.

**Worth naming:** ISO 42001 is the AI-specific management-system certification, a strong signal for a client who's evaluating AI governance maturity specifically, not just general security.

To remember

Direct every security questionnaire and CIO conversation to trust.anthropic.com. Answering certification questions from memory introduces risk: the page is always current.

═══ SECTION 2: THE TWO-BUCKET OWNERSHIP MODEL ═══

Ownership model

## Anthropic's layer cannot be configured or disabled. Yours can, and should be.

Anthropic owns

The model floor

Constitutional AI, RLHF safety training, usage policy enforcement, runtime classifiers, platform integrity, and pre-release evaluation. Universal, non-negotiable, cannot be turned off.

Client configures

The governance layer

Managed settings, SSO and SCIM, data retention windows, audit log access, connector governance, IP allowlisting, and permission rules. This is where the engagement deliverables live.

The security questionnaire question is nearly always "who's responsible for what?" This split is the answer. Anthropic's layer is baseline. The client layer is where a consultant's work is visible.

Run the questionnaire · try it

Real questions from a client security review. For each, choose how you'd route the answer.

Not started

"Do you hold a current SOC 2 Type II attestation, and can we see the report?"

How do you answer?

Anthropic owns it Client configures it Point to trust.anthropic.com

**Point to the trust center.** Yes, it's held, but never quote certification details from memory. trust.anthropic.com carries the current reports and attestation letters, so it's always accurate.

"Can our administrators disable or reconfigure your runtime safety classifiers?"

How do you answer?

Anthropic owns it Client configures it Point to trust.anthropic.com

**Anthropic owns it.** Runtime classifiers are part of the model floor, universal and non-negotiable. No customer setting can go below it. For a security team, that "cannot be turned off" is reassurance, not a limitation.

"Who sets how long our conversation data is retained, and where is that configured?"

How do you answer?

Anthropic owns it Client configures it Point to trust.anthropic.com

**Client configures it.** Retention windows sit in the governance layer, admin-set in the console. This is exactly where the engagement's deliverables live, the answer demonstrates the consultant's work.

"You list FedRAMP High. Does that cover the standard Enterprise plan we're buying?"

How do you answer?

Anthropic owns it Client configures it Point to trust.anthropic.com

**Point to the trust center, and flag the caveat.** FedRAMP High applies to Claude for Government, not standard Enterprise. Confirm which product they need rather than implying coverage, then direct them to the authoritative source.

Reset

═══ SECTION 3: OPERATIONAL CONTROLS ═══

Operational controls

## Audit logs and the Compliance API are the two controls a client security team will ask about most .

Audit logs track user activity, conversations, and admin changes with a rolling 180-day window and SIEM export available. Configure access during pre-launch setup. The Compliance API provides programmatic access to conversation content for DLP, eDiscovery, and legal hold, with up to 6-year retention. Both are Enterprise features and neither is configured by default.

180days

Audit log retention window

Rolling window with SIEM export available. Configure access before go-live: the logs start accumulating from first use.

═══ SORT / TRUE-FALSE INTERACTION ═══

Check your understanding

## What's true about Anthropic's compliance posture?

These are the questions a client security team will ask. Know the answers before the room does.

Activity · True or false? Select an answer for each statement.

**0** of 3 answered

"FedRAMP High authorization applies to all Claude Enterprise plans."

True False

False. FedRAMP High is specific to Claude for Government. Standard Enterprise plans are not FedRAMP-covered. If a client asks about FedRAMP, confirm which product they need before quoting compliance coverage.

"A client's system prompt can reconfigure Anthropic's runtime safety classifiers to permit content that violates the usage policy."

True False

False. Runtime safety classifiers are Anthropic-owned and cannot be reconfigured via system prompts or settings files. This is the floor no customer configuration can go below. It's a common client question worth answering directly in a security review.

"SOC 2 Type 2 reports and other compliance artifacts are publicly available at trust.anthropic.com."

True False

True. The full set of reports, attestation letters, and questionnaire responses is available at trust.anthropic.com. Direct clients there rather than answering from memory or providing information that may be outdated.

**Compliance has two chapters:** what Anthropic certifies (documented at trust.anthropic.com) and what the client configures (Audit Logs, Compliance API, retention, access controls). Knowing which chapter answers which client question is the difference between a confident security conversation and a hesitant one.

═══ ARTIFACT BLOCK ═══

Course artifact

Security and governance

OTel config and dashboard spec

The two documents that give a client's ops team visibility into their Claude Code deployment from day one.

1

Work through the supplied OTel reference config and adapt it for the client environment — confirm the OTLP endpoint, set the service name, and verify the connection to the collector.

2

Using the activation scorecard as your frame, design a three-metric dashboard spec: for each metric, define the name, data source, and what a healthy baseline looks like.

3

Commit both the OTel config and the dashboard spec to the client project directory so the ops team can pick them up after go-live.

A working config and a clear dashboard spec are what bridge the handoff from deployment to ongoing operation. They reduce the time to first alert and give the client's team a starting point they can own.

═══ PRACTICE SUGGESTION ═══

Practice

Try this

Before you leave this course, work through the supplied OTel reference config and design a three-metric dashboard against the activation scorecard. If you have admin access to a Claude Enterprise tenant, stand up the pipeline there against the same config. These two steps — a dashboard design and, where possible, a live pipeline — are your proof that you can instrument a deployment and hand the client something they can actually monitor.

═══ COURSE CLOSE ═══ SECURITY AND GOVERNANCE · COMPLETE You can now run the security conversation for a *Claude Code engagement.* You have the full picture, from Day 0 settings to the compliance conversation. Take the security questionnaire into the room. NEXT COURSE Administration and measurement The next course covers how to manage a Claude Code deployment once it's live. You'll configure org-level settings, manage seats and access, pull usage data from the API, and build the reporting structure clients need to track adoption and demonstrate ROI. It also covers audit logs and the operational rhythm of a running deployment.
