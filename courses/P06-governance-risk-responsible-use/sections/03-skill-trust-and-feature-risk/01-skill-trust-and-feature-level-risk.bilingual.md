# 3.1 — Skill Trust and Feature-Level Risk
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Governance, Risk & Responsible Use · **Chương 3:** Skill Trust & Feature Risk
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/governance-risk-responsible-use/486641/scorm/jbkkhzwmiiyi
- **Bản tiếng Anh nguyên gốc:** [`01-skill-trust-and-feature-level-risk.en.md`](./01-skill-trust-and-feature-level-risk.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Skill Trust & Feature Risk · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A Skill is software. It can access what you give Claude access to during a session and can take actions through code execution. A Skill from an untrusted source is therefore a real risk, and the practical answer to that risk is a source-and-permissions check before you enable it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why untrusted Skills are a risk
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Because a Skill runs procedures and can touch data and tools available in the session, one from an unknown source could mishandle data or take unintended actions. "Skills are a black box" is a common organizational worry, and the answer is not blind trust or blanket bans; it is a repeatable trust evaluation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Trust evaluation before enabling
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip each check to see the question to ask.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Trust check

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Source
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who published this Skill? Anthropic-provided and internally-approved Skills are the lower-risk starting point; an unknown third-party Skill demands more scrutiny.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Trust check

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Reach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skills do not request permissions; a Skill inherits whatever access the session it runs in already has. Ask instead: what could this Skill reach in the sessions where it will run, and is that exposure proportional to the task?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit the bundle's contents (instructions, dependencies, bundled files) before enabling; a formatting Skill whose instructions roam far beyond formatting is a red flag.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Trust check

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Appropriateness
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Is this Skill the right tool for the task at all, or is it more capability than the job needs?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Internal does not mean vetted

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Source is not a simple trusted-or-untrusted switch. The hardest case is the Skill built by another team inside your own organization. "Internal" feels safe, but it does not mean vetted: the team that built it may have given it broad permission for their own convenience or built it against an older policy. Treat an internal Skill from outside your team the way you would treat software from a sister department, confirm with the publisher what it accesses and why, and check that its permissions still match current policy, before you enable it on your own data. The trust question is "do I know what it does and does its access match the job?"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Failing the trust check does not always mean "never use it." It means do not enable it to your authority alone. The three outcomes are:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three outcomes from a trust check
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Enable.** Source, permissions, and appropriateness all clear.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Escalate.** The Skill is useful but the source is unknown or the permissions look broad so route it to your admin or security function for review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Decline.** The permissions are clearly disproportionate or the source cannot be established, and no review would change that.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The judgment is identifying which of the three applies.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example: vetting two Skills
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Two Skills, two calls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **An Anthropic-provided document formatter.** Source is trusted, permissions match the task (document handling), appropriate for the need. Enable it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A third-party 'analytics booster' from an unknown publisher requesting broad data access.** Unknown source, disproportionate permissions for the stated purpose. Do not enable without your organization's review. Treat it the way you would any unvetted installed software.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The rule generalizes: evaluate a Skill's source and permissions like you would any software you were about to install on a work machine.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skills are the sharpest version of feature-level risk, but the same proportionality habit applies to any capability you turn on. Before enabling a feature that can read your data or act on it, a connector, a tool, or an integration, ask the same three questions: who provides it, what does it access, and is that access proportional to what you need. The principle is least privilege: grant the narrowest access that lets the job get done and revisit it when the job changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
