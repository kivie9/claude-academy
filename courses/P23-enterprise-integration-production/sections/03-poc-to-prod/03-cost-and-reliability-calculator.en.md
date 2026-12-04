# 3.3 — Cost & reliability calculator

- **Source:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa

---

*Checkpoint · POC to Prod · 5 min*

Use the calculator to explore configurations. Adjust the model tier, prompt caching, max_tokens cap, and call-volume multiplier; the readouts show monthly cost and p95 latency for each setting. Your goal: find a configuration that meets both the cost ceiling and the latency target at the same time. The calculator only displays values; it does not score your exploration. (Figures are representative for modeling; confirm current rates at publish time.)

Scenario

A customer service agent processes **50,000 requests per month**. The system prompt is **5,000 tokens** and stable across requests. Average user input is **300 tokens**, average output is **400 tokens**. The **cost ceiling is $800/month**. The **p95 latency target is 3 seconds**.

Model tier Haiku Sonnet Opus

Prompt caching

On

Max_tokens cap: 512

Call-volume multiplier: 1.0×

Est. monthly cost

$720

Cost ceiling: $800/mo

p95 latency

2.5s

Latency target: ≤3s

Decision: Once you have a configuration that meets both targets, which lever did the most work to get there?

**A.** Switching to Opus, because the most capable model is always safest.

**B.** Turning prompt caching on, because the 5,000-token system prompt is stable across all 50,000 requests, so caching it cuts the dominant input-cost driver.

**C.** Raising the max_tokens cap, because more headroom improves quality.

Submit Skip for now
