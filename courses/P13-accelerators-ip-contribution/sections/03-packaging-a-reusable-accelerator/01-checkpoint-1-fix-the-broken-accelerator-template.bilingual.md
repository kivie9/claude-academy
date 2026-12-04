# 3.1 — Checkpoint 1: Fix the broken accelerator template
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 3:** Packaging a reusable accelerator
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-checkpoint-1-fix-the-broken-accelerator-template.en.md`](./01-checkpoint-1-fix-the-broken-accelerator-template.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Packaging a reusable accelerator · · · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. Below is an agent template another team is supposed to reuse. It has one defect: a customer-specific value is hardcoded where a parameter belongs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The template as shipped

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# agent_template.py : "reusable" code-review agent def build_review_agent(): return Agent( model="claude-opus-4-8", system_prompt=SYSTEM_PROMPT, tools=[read_file, run_linter], repo_path="/home/acme/checkout-service", # customer repo )
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> (Confirm current model ID at platform.claude.com/docs/en/about-claude/models at build time.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identify the hardcoded value, then write the corrected function signature and the parameterized line that replaces it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare with model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skipped

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Move on if you need to but come back before the cumulative task. A later checkpoint plants a version of this same hardcoding defect among two others and is harder to spot under multi-layer load.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
