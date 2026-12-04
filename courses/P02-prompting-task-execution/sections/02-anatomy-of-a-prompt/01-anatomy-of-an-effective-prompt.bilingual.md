# 2.1 — Anatomy of an Effective Prompt
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Prompting & Task Execution · **Chương 2:** Anatomy of a Prompt
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-anatomy-of-an-effective-prompt.en.md`](./01-anatomy-of-an-effective-prompt.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Anatomy of a Prompt · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A strong prompt is built from components, and most weak prompts are missing one or more of them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Naming the components turns prompting from guesswork into a checklist you can run before sending any non-trivial request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The component stack
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Five components carry almost all the weight in a professional prompt. Flip each card to see what it controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Component

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Role
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who you want Claude to be for this task: a financial analyst, an editor, a policy reviewer. Role sets the vocabulary, depth, and assumptions Claude brings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Component

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Context
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The background Claude cannot know unless you provide it: the audience, the situation, prior decisions, the source material. This is the component professionals most often omit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Component

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Task
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The specific action, stated as a clear instruction. "Summarize," "compare," "draft," "identify": one primary verb, stated unambiguously.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Component

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Constraints
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The boundaries: length, tone, what to include, what to leave out, what to avoid. Constraints are how you keep the output usable without heavy editing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Component

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Output format
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The shape of the result: a table, a bulleted list, a three-paragraph memo, a draft email. Stating the format up front saves an iteration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Not every prompt needs all five. A quick question needs a task and maybe a constraint. A client deliverable needs all five. The skill is noticing which components a given task requires.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Description in practice
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Description competency is the habit of making each component explicit instead of assuming Claude will infer it. Unless you connect a source through a Connector, Claude cannot see your inbox, your org chart, or last week's meeting, and even with a connector, Claude sees only what you have allowed it to access. Anything that lives only in your head or outside a connected source is a context gap, and context gaps are the single most common reason a prompt underperforms for new users.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Diagnosing a weak prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Hold a disappointing prompt against the component stack and the gap usually becomes obvious. Missing context produces generic output. An ambiguous task verb produces the wrong action. Absent constraints produce output that is the wrong length or tone. The components are also a diagnostic checklist, which is why Lesson 4 returns to them when output falls short.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
