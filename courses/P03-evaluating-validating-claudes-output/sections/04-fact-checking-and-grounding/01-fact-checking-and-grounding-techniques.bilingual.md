# 4.1 — Fact-Checking and Grounding Techniques
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 4:** Fact-Checking & Grounding
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-fact-checking-and-grounding-techniques.en.md`](./01-fact-checking-and-grounding-techniques.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Fact-Checking & Grounding · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The strongest verification is built into the prompt, before the output exists.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A few prompt habits cut hallucinations at the source rather than catching them after the fact, and they make whatever remains far easier to audit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Prompt for verifiability
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Permit "I don't know."** Tell Claude explicitly that admitting uncertainty is acceptable. Without that permission, a model under pressure to answer is more likely to fill the gap with something invented.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Restrict to provided sources.** For document work, instruct Claude to answer only from the materials you supplied and to flag anything those materials do not cover. This converts open-ended generation into bounded retrieval.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Require auditable citations.** Ask for the specific source and location behind each claim, in a form you can check. A citation you cannot trace is not a citation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Grounding techniques
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Quote first, then analyze.** For long documents, ask Claude to extract the supporting quotes before drawing conclusions. Grounding the analysis in pulled quotes makes both the reasoning and the errors visible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Best-of-N comparison.** Re-run the same request and compare. Where the runs agree, confidence rises; where they diverge, you have found the soft spots that need a human look.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Validate against authoritative sources.** For claims that matter, check against a trusted external reference rather than a second Claude response. In-product aids help here: Claude for Excel can produce cell-level citations that tie figures back to their inputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Verbatim prompts
*(VI: Chưa dịch tiêu đề)*

## The techniques as verbatim prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each technique is a phrase you can paste. The wording is the skill.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permission to not know

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "If the answer is not supported by the documents I provided, say so explicitly rather than estimating. It is acceptable to answer 'the provided materials do not cover this.'"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Source restriction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Answer using only the attached contract. Do not use general knowledge. For anything the contract does not address, list it under 'Not covered by this document.'"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Auditable citation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "For every claim, cite the section and clause number it comes from, in parentheses, so I can verify it against the source."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Quote-grounding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Before you analyze, extract the exact sentences from the document that bear on my question. Then base your analysis only on those quotes."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The verification checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before relying on an output: did I allow uncertainty, restrict to sources where appropriate, require citations I can audit, and check the high-stakes claims against something authoritative? Building these into the prompt is cheaper than rebuilding trust in the output afterward.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
