# 4.1 — Skills and Code Execution
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Model Foundations · **Chương 4:** Capability Layer
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-skills-and-code-execution.en.md`](./01-skills-and-code-execution.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Capability Layer · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Entry points determine where you work. The capability layer determines what Claude can do within that entry point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three features extend Claude's default text-generation behavior in ways that matter for professional work: **Skills** for consistent procedures, **Code Execution** for verified computation, and **Memory** for continuity across sessions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The four-layer model
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Think of the relationship between layers in the following way:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Projects carry context
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What background knowledge and standing instructions apply to this workstream.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Skills define procedures
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How a specific task should be executed, consistently, every time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Code Execution verifies computations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the result must be correct, not merely plausible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Memory persists continuity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Relevant facts carry forward across sessions without re-entry.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The layers are independent. Use any combination based on what the task requires. A one-off question needs none of them, while a recurring analytical workflow might use all four.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Skills
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Skills are reusable procedures. Anthropic provides built-in Skills for common professional tasks: creating, editing, and analyzing Excel spreadsheets, Word documents, PowerPoint decks, and PDFs. Custom Skills can be added via settings for task-specific workflows. Skills live at the account level, not inside any one Project, and Claude invokes them automatically when relevant in any conversation, inside or outside a Project. A Project's own configuration is its standing instructions and knowledge base; an active Skill tells Claude to follow a defined procedure for that task type, consistently, wherever it applies.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **There are two things to keep in mind about Skills:**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> First, Skills reduce variance, but they do not eliminate it. A Skill that generates weekly reports in a consistent format will still produce different prose each time it is run. Review stays in your workflow regardless of how well the Skill is configured.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Second, Skills require a trust evaluation. A Skill has access to whatever you give Claude access to during the session. Before enabling a third-party Skill, review its source and the permissions it requests. Anthropic-provided Skills and Skills approved by your organization are the lower-risk starting point. Module 6 covers this evaluation in full.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Code Execution
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Code Execution is Claude's sandboxed computation environment. Claude writes and runs code internally, then returns the result. You do not write the code yourself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why this distinction matters:** Claude generates prose by producing the most probable next sequence of text. This works well for language tasks. For computation, it produces plausible-looking numbers that may or may not be accurate. Code Execution produces a verified result by running the calculation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use Code Execution instead of asking Claude to calculate when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Any numeric output will be used or reported (calculations, projections, summaries of figures)
> - Data needs to be transformed or cleaned (date normalization, deduplication, field formatting)
> - The output needs to be a chart or visualization
> - The output needs to be a real downloadable file (.xlsx, .pptx, .docx, .pdf)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
