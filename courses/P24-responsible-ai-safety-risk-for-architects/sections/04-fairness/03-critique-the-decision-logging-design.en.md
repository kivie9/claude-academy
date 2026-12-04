# 4.3 — Critique the decision-logging design

- **Source:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq

---

*Checkpoint · Fairness · 3 min*

**Try it now.** You are looking at a system sketch for a decision-support flow. Click the components where transparency is missing or insufficient, such as a routing step that is never logged or a decision that cannot be reconstructed. Each click reveals what that gap means for an affected user or a regulator.

*Select all gaps. Leave adequately logged components unselected.*

✓

Gap

A routing step that sends some cases down a different path with no log entry.

↓

✓

Gap

A retrieval step whose returned context is not captured.

↓

✓

Gap

A model output stored without the inputs that produced it.

↓

✓

Adequate

Inputs, outputs, and routing are all logged and tied to a session ID.

✓

Adequate

The log is queryable per decision and retained for 90 days.

✓

Gap

An aggregate accuracy dashboard with no per-subgroup breakdown.

Check answers Skip for now
