# 11.1 — Design the RAG pipeline
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Solution Design · **Chương 11:** 8 min
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq
- **Bản tiếng Anh nguyên gốc:** [`01-design-the-rag-pipeline.en.md`](./01-design-the-rag-pipeline.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Exercise · 8 min · · · RAG Pipeline Design*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The brief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A professional-services partner has a corpus of roughly 4,000 documents: client engagement contracts (highly structured, section-numbered), past project write-ups (long-form prose), and a methodology handbook (structured, with defined procedures). Their team asks three kinds of question: "what does our methodology say about X?" (concept lookup), "find the clause about termination in the Acme contract" (exact-target lookup), and "summarize how we've handled engagements like this one" (broad synthesis across write-ups).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Draft your pipeline design. For each of the three document types, name the chunking approach you would use and explain why. Then name the indexing strategy for the full corpus and state the trade-off you are making. Write your answer before clicking to reveal the model answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Feel free to ask Claude to compare what you've written with the provided answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your pipeline design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal the model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Contracts and methodology handbook:** Hierarchical chunking that preserves section and subsection structure. Both sources are structured and section-numbered, so retrieving at the section level keeps the clause or procedure intact and self-contained. Fixed-size chunking cuts across section boundaries and loses the structural context the query depends on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Project write-ups:** Semantic chunking on meaning boundaries so each retrieved chunk is self-contained. Long-form prose has no section numbers to anchor hierarchical chunking, and fixed-size chunks cut mid-idea. Semantic chunking keeps each retrieved passage coherent enough to answer the question on its own.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Indexing strategy:** Hybrid dense-plus-sparse. The query set mixes exact-clause lookups ("find the termination clause in the Acme contract") with open-ended conceptual questions ("how did we approach X?"). Sparse handles exact-target lookups where specific identifiers matter; dense handles concept-lookup and synthesis queries where meaning, not exact terms, drives the match. Neither alone covers both patterns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The dominant trade-off:** query variety is the load-bearing constraint. The hybrid index adds retrieval compute and a rank-fusion step, but those costs earn their place because the query set genuinely needs both modes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How did your design compare?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Correct: my design matched Partial: close, but off on one piece Incorrect: I missed the structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
