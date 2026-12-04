# 6.3 — Checkpoint

- **Source:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww

---

CheckpointContext Engineering·3 min

# Checkpoint 5 · Diagnose the context failure

The session trace below shows a multi-turn agent run with degrading tool selections. Read the trace, identify which turn triggered the failure, name the mechanism, and select the one-line fix from the three options below.

Session trace

Click each turn to inspect it.

| Turn | Tool called | Result size |
| --- | --- | --- |
| 1 | fetch_policy_document, correct selection | 2,400 tokens |
| 2 | fetch_policy_document, correct selection | 2,400 tokens |
| 3 | fetch_policy_document, correct selection | 2,400 tokens |
| 4 | fetch_policy_document, correct selection | 2,400 tokens |
| 5 | search_knowledge_base instead of apply_coverage_rule, wrong selection | 1,800 tokens |
| 6 | search_knowledge_base again, wrong selection (same as turn 5) | 1,800 tokens |
| 7 | Session ends without result | N/A |

Turn 7

Session ends without result, N/A. The session never recovers and terminates without completing the task.

AAdd a clearer description to the apply_coverage_rule tool schema.

BPrune fetch_policy_document results after each turn so that accumulated outputs do not crowd out current instructions, and apply compaction before turn 5.

CIncrease max_tokens in the API call to give Claude more room to respond.

Submit

Skip for now

### Trace Turn Details

- Turn 1
- Turn 2
- Turn 3
- Turn 4
- Turn 5
- Turn 6
- Turn 7
