# 6.3 — Checkpoint
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 6:** Context Engineering
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint.en.md`](./03-checkpoint.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> CheckpointContext Engineering·3 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Checkpoint 5 · Diagnose the context failure
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The session trace below shows a multi-turn agent run with degrading tool selections. Read the trace, identify which turn triggered the failure, name the mechanism, and select the one-line fix from the three options below.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session trace

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Click each turn to inspect it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Turn | Tool called | Result size |
> | --- | --- | --- |
> | 1 | fetch_policy_document, correct selection | 2,400 tokens |
> | 2 | fetch_policy_document, correct selection | 2,400 tokens |
> | 3 | fetch_policy_document, correct selection | 2,400 tokens |
> | 4 | fetch_policy_document, correct selection | 2,400 tokens |
> | 5 | search_knowledge_base instead of apply_coverage_rule, wrong selection | 1,800 tokens |
> | 6 | search_knowledge_base again, wrong selection (same as turn 5) | 1,800 tokens |
> | 7 | Session ends without result | N/A |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Turn 7

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session ends without result, N/A. The session never recovers and terminates without completing the task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> AAdd a clearer description to the apply_coverage_rule tool schema.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> BPrune fetch_policy_document results after each turn so that accumulated outputs do not crowd out current instructions, and apply compaction before turn 5.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CIncrease max_tokens in the API call to give Claude more room to respond.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Trace Turn Details
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Turn 1
> - Turn 2
> - Turn 3
> - Turn 4
> - Turn 5
> - Turn 6
> - Turn 7

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
