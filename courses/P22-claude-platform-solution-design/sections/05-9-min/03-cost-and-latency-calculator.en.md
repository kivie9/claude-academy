# 5.3 — Cost & latency calculator

- **Source:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq

---

*Checkpoint · 9 min · · · Model & Context Strategy*

Use the calculator to explore configurations. Set the model tier (Opus / Sonnet / Haiku), context strategy (monolithic / progressive), call volume per day, and extended thinking (on / off). The readouts show cost and latency for each setting. Your goal: find a configuration that meets both the cost ceiling and the latency budget at the same time, the two cannot be traded against each other. The calculator only displays values; it does not score your exploration. More than one valid configuration exists.

Model tier OpusSonnetHaiku Context strategy MonolithicProgressive Calls per day Extended thinking OffOn

Estimated monthly cost

,

Median latency

,

Illustrative figures based on published list pricing as of June 2026 (current per-million-token input/output pricing for Opus, Sonnet, and Haiku, available at docs.claude.com). Verify current pricing and latency at docs.claude.com before relying on these numbers with a partner.

## Decision: identify the load-bearing control

Once you have a configuration where both readouts are within budget, ask: which single setting, if relaxed, would breach a budget first?

**A.** The call volume, because it is the only input you cannot change. **B.** The dominant constraint's control, for example, if latency is the tight budget, the model tier or extended-thinking setting that drives latency. **C.** None; any setting can be changed freely once both readouts are green.

Submit Skip for now

Once you have a passing configuration and have selected the correct answer above: in 2–3 sentences, name the dominant constraint in your passing configuration and identify the single setting that is load-bearing for it. Write your answer, then reveal the model answer below.

Your rationale

Reveal the model answer

The dominant constraint depends on which budget was tighter in your configuration. If latency is the binding constraint, the model tier and extended-thinking setting are load-bearing, those are the controls that most directly move latency. If cost is binding, the tier and context strategy are load-bearing. The load-bearing control is the one tied to whichever budget had the least margin. Naming it explicitly is what makes the configuration defensible rather than lucky.
