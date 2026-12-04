# 7.1 — Critique the orchestration design

- **Source:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq

---

*Checkpoint · 5 min · · · Pattern Selection*

Draft architecture submitted for review

Below is a draft multi-agent architecture submitted for review: an orchestrator fanning a large document-classification job out to subagents. Six components are listed. Select the three that carry a control or failure-boundary defect.

Select **exactly 3** components that carry a control or failure-boundary defect.

1Orchestrator decomposes the corpus into per-document units

↓

2Subagents run in parallel, each returns a verdict

↓

3Synthesis sums returned verdicts into a report

↓

4Irreversible action (auto-archive) taken with no human gate

5No retry or gap-flag on a failed subagent 6Shared trace ID propagated to every subagent

Submit Skip for now
