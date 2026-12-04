# 1.5 — Checkpoint: recommend the option and name the missing element

- **Source:** https://anthropic-partners.skilljar.com/stakeholder-engagement-lifecycle-gtm/486650/scorm/xdrwlkyjtpf

---

Tradeoffs & GTM · Checkpoint

Try it now. Read the one-paragraph stakeholder briefing and the three option presentations written in plain language. One option is technically accurate and presented comprehensively. One is technically accurate, but its presentation is missing an element. One is inappropriate for the stated constraints. Recommend the option to put forward, then name the single element missing from the second option's presentation.

Briefing

A mid-sized insurer wants Claude to draft adjuster responses to policyholder queries. The workflow is covered by state insurance regulation with an audit-trail obligation. Volume is high and steady. The sponsor cares about response quality and about keeping a defensible record of every automated interaction.

| Option | Presentation as shown |
| --- | --- |
| A | Workflow pattern with per-interaction logging built in. Gains: full audit trail, quality gate before sending. Gives up: a small latency cost from the logging step. Reversal: minor, logging can be tuned without redesign. |
| B | Workflow pattern that trades the logging step for lower latency. Gains: faster responses. Gives up: per-interaction audit detail. |
| C | Single augmented call with no logging and no human gate, chosen for lowest build cost. |

Part 1: Which option should you recommend?

AOption A, logging built in, full audit trail BOption B, trades logging for lower latency COption C, no logging, no human gate

Part 2: What single element is missing from Option B's presentation?

AWhat Option B gains (faster responses is not named clearly enough) BWhat Option B gives up (audit detail loss is not explained) CThe reversal cost, what it costs to restore logging after the design depends on the latency gain DThe compliance posture this option creates

Check answer Skip
