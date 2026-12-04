# 2.1 — Configuring Claude Projects
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration & Knowledge Management · **Chương 2:** Configuring Projects
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-knowledge-management/486640/scorm/20y8x3tomwpec
- **Bản tiếng Anh nguyên gốc:** [`01-configuring-claude-projects.en.md`](./01-configuring-claude-projects.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Configuring Projects · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A Project has several configuration slots, and the skill is putting each piece of a recurring need into the right one. Instructions govern behavior, the knowledge base holds facts, Skills carry procedures, and scoped Memory keeps continuity. Choosing the right slot for each need is what makes a Project run smoothly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The four configuration mechanisms
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip each card to see what belongs in that slot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mechanism

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Standing instructions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How Claude should behave across every conversation in the Project: tone, format defaults, verification habits. Behavior, not facts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mechanism

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Knowledge base
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The documents, policies, and reference files Claude should draw on without re-uploading. Facts and reference, not behavior.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mechanism

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Skills
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Repeatable procedures Claude should follow consistently for a task type. Procedure, not one-off instruction. Skills live at the account level under Customize, not inside any one Project, a Skill you build is reusable across any Project that needs it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mechanism

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Scoped Memory
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Continuity within the Project, kept separate from your other Projects so context does not bleed between workstreams.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Choosing the right mechanism
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The recurring question is: instruction, knowledge, or Skill? A rule about behavior ("always cite sources") is an instruction. A fact Claude needs ("our brand palette is these hex codes") is knowledge. A multi-step procedure ("format findings into our standard report template") is a Skill, built once at the account level under Customize and reused across any Project that needs it, rather than configured inside a single Project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Putting a procedure into the instructions, or a behavior rule into the knowledge base, is the most common configuration mistake, and it makes the Project harder to maintain.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example: a client account workspace
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> One Project per client

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A consultant sets up one Project per client. For Client A:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Standing instructions:** "Write in a formal register. Always cite the source document for any factual claim. Flag anything you are unsure of rather than guessing."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Knowledge base:** the client's brand guide, the current statement of work, and the last three status reports.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Skill (account-level, reused here):** the firm's status-report formatter, which lives under Customize at the account level and is available to any Project, so every weekly update comes out in the same structure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scoped Memory:** the client's stakeholder names and standing preferences, which never appear in Client B's Project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On Team or Enterprise, the Project can be shared with the engagement team under permissions, so everyone works from the same configured baseline. Project-scoped Memory is what guarantees Client A's context does not appear in a Client B conversation, the separation that makes one-Project-per-client safe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Scoped Memory as a first-class mechanism
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Memory is easy to treat as an afterthought, but in a Project, it is a configuration slot like any other. Instructions say how Claude should behave and the knowledge base says what is true. Skills carry reusable procedures at the account level, available to any Project that needs them. **Scoped Memory holds what the Project has already settled:** the stakeholder names, the standing preferences, the decisions from earlier conversations you do not want to restate every time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The word that matters is "scoped". A Project's Memory is sectioned off from your other Projects, so context built up for one client or workstream never appears in another. That isolation is what makes Memory safe for sensitive or client-specific continuity. Claude remembers what it needs to without the risk of it revealing information to the incorrect audience. Deciding what belongs in Memory versus knowledge comes down to type: a stable reference fact goes in knowledge while an evolving record of Project decisions goes in Memory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When a need spans two mechanisms
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The pairing rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cleanest configurations rarely map a need to a single slot. The most common pattern is a behavior rule plus the facts it acts on: "Always cite the source document for factual claims" is a standing instruction, but the documents it cites live in the knowledge base. Neither works alone: the instruction has nothing to cite without the documents, and the documents get used inconsistently without the instruction. Skills pair the same way: a status-report Skill carries the procedure, while the brand guide it formats against sits in knowledge. So when you configure a Project, ask which slot a need belongs in, and whether it needs two slots wired together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
