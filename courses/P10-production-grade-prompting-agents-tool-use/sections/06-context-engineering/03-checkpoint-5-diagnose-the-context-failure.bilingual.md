# 6.3 — Checkpoint 5 · Diagnose the context failure
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 6:** Context Engineering
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint-5-diagnose-the-context-failure.en.md`](./03-checkpoint-5-diagnose-the-context-failure.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Context Engineering · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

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
> Turn 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> fetch_policy_document, correct selection, 2,400 tokens. Last correct turn. Four large tool results (9,600 tokens) are now sitting in the context window, crowding the instructions that tell Claude which tool to use next.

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
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
