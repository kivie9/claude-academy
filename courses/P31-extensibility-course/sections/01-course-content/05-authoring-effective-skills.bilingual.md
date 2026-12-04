# 1.5 — Authoring effective Skills
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486609
- **Bản tiếng Anh nguyên gốc:** [`05-authoring-effective-skills.en.md`](./05-authoring-effective-skills.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 5 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A developer built a Skill. Claude never loads it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can author a Skill that Claude correctly invokes, that doesn't over-load context, and that the client's team can maintain after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: The description as trigger

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The most important line you'll write

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The description is the trigger. Everything else is secondary
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The scenario is common: a developer builds a well-structured Skill, commits it to the repo, and Claude never loads it. The instructions are fine. The description isn't.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude reads the `description` field in the SKILL.md frontmatter to decide whether a Skill is relevant to the current task, before loading any instructions. A vague description means Claude doesn't know when to load it. An over-broad description means Claude loads it on every task and creates context overhead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vague: won't trigger reliably

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> description: Apply PR format

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude doesn't know when "PR format" applies. This won't load on PR creation tasks because there's no explicit trigger condition.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Precise: triggers correctly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> description: Apply the client's internal PR description format when creating or reviewing pull request descriptions. Includes required fields: summary, testing plan, reviewer checklist, and linked ticket.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The trigger condition is explicit. Claude knows when to load this, and what it will find when it does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three rules for a description that works:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Name the trigger condition

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "When creating or reviewing pull request descriptions" : be explicit, not implied.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Name the output or context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "PR description format": what does the Skill produce or apply? Claude needs to match this against the task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mention key materials

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Includes required fields: summary, testing plan, reviewer checklist". Distinctiveness helps Claude choose between multiple similar Skills.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: Five best practices

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Authoring principles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Practices that separate Skills that last from ones that drift
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> From the Skills Workshop. These aren't guidelines. They're the difference between a Skill the team maintains and one they quietly stop using.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep it focused

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One Skill per workflow. Don't bundle coding standards, PR format, and security review into one file. Focused Skills load precisely; bundled ones load when only one part is needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Start simple

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Core guidance first. Expand based on real usage. The gaps that show up in practice are better guides than the gaps you anticipate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use examples

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One worked example beats three paragraphs of rules. Show Claude what good output looks like. Don't just describe it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test incrementally

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test after each change. Don't build a complex multi-file Skill without verifying the simple version first. A Skill that fails silently is worse than no Skill.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Version your Skills

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Client standards change. When the client's PR template changes, the Skill needs to change. Treat Skills like code. They belong in version control with the same rigour as production code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Worked construction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Worked example

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building a TypeScript API documentation Skill from scratch
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A concrete walkthrough of the five-step authoring process for a Knowledge Skill. You'll use this pattern on most GSI engagements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Step 1: Identify the trigger** When does this Skill activate? Be specific: "When writing or reviewing TypeScript function signatures, API endpoints, or service interface documentation."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Step 2: Write the description**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `description: Apply the client's TypeScript documentation standard when writing or reviewing function signatures, API endpoints, or service interfaces. Includes JSDoc format, required fields, and example patterns.`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Step 3: Write the SKILL.md core** State the format. Show one complete example. List required fields. Link to the reference file rather than embedding it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SKILL.md structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `--- name: TypeScript API Documentation Standard description: Apply the client's TypeScript documentation standard... --- ## Format All functions and endpoints must use JSDoc with the following required fields: @param, @returns, @throws, @example. ## Example [One complete compliant function signature with JSDoc block] ## Required fields [List of fields and their formats] Read ./spec-template.yaml for the full endpoint schema.`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Step 4: Bundle the reference file**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `api-docs-skill/ ├── SKILL.md └── spec-template.yaml ← full schema, loaded on demand`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Step 5: Test** Request "Document this endpoint" and verify: Did Claude load the Skill? Does the output match the standard? Fix the description if Claude didn't load it. Fix an instruction if Claude loaded it but produced the wrong output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The skill creator shortcut

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt Claude: **"Build a Skill for [task]. Here are 5 examples."** Claude generates the folder structure, SKILL.md, and example files. Start here for Knowledge Skills. It's faster than writing from scratch and the description will reflect how Claude actually interprets the task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Description authoring

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which description actually triggers the Skill?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A developer asks Claude to 'document this endpoint.' The Skill should load, but only if the description tells Claude when to use it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Description design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which description is more likely to trigger the correct Skill when a developer says 'document this endpoint'?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> description: Documents API endpoints and function signatures using JSDoc format with required fields and example patterns. Use when a developer asks Claude to document code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> description: Help with API documentation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> description: Apply the client's TypeScript documentation standard when writing or reviewing function signatures, API endpoints, or service interfaces. Includes JSDoc format, required fields, and example patterns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** Three elements make this description effective: the trigger condition ('when writing or reviewing function signatures, API endpoints, or service interfaces'), the output format ('JSDoc format, required fields'), and a distinctive marker ('the client's TypeScript documentation standard'). Claude uses all three to determine relevance before loading the full SKILL.md. **A** has the right structure — trigger condition, format, examples — but no distinctive marker. If the client has two documentation Skills (one for TypeScript, one for OpenAPI), Claude can't tell them apart. The description needs to name what makes this Skill different from others that cover similar ground. **B** is too vague to trigger reliably. It could match almost any documentation request and gives Claude no basis for choosing this Skill over a general one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A Skill that's mostly working, consistently wrong on one thing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The team has been using the Skill for two weeks. The feedback is specific and actionable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Skill authoring

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've built a Skill for the client's incident post-mortem format. The team has used it for two weeks. Feedback: "Claude keeps adding a 'lessons learned' section even in minor incidents. We only use that for P1/P2." Which fix is right?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Add a targeted rule to SKILL.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Only include the lessons learned section for P1 and P2 severity incidents."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Remove the Skill and go back to manual prompting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team has a working process without it; the Skill is causing more problems than it solves.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Add more examples of minor incident post-mortems

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> More examples should help Claude understand what minor incidents look like and stop adding the section.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A is correct.** Skills behave like staff — they follow the instructions they've been given. The fix for consistent wrong behaviour is a specific, explicit rule: "Only include the Lessons Learned section for P1 and P2 incidents." One sentence closes the gap. **B:** Removing the Skill discards two weeks of adoption for a problem a single sentence fixes. The Skill is working; one instruction is missing. **C:** Adding examples of minor incidents gives Claude more examples of something it's already doing wrong. Claude applies explicit written constraints first — it doesn't infer behavioural rules from example patterns alone. Name the constraint directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 5 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activation plugin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sample Skill

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Author a `SKILL.md` for one pattern your client team uses consistently — code review, test generation, or documentation. Follow the description-first structure from this lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test it locally: open a Claude session in the repo and verify the Skill loads. The description should trigger it on the right tasks without over-triggering on unrelated ones.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This file becomes the `skills/` component of the activation plugin you will package in Lesson 5.8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Skill you authored here: `SKILL.md` and any bundled reference files. This is the `skills/` component of the activation plugin you'll package in Lesson 5.8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 5 OF 8 COMPLETE Skills authored. *Now automate the guardrails.* A well-authored Skill has a **precise description** that triggers on exactly the right tasks, focused instructions with one worked example, and linked reference files for the detail Claude only needs occasionally. UP NEXT · LESSON 6 Hooks: automating guardrails and workflows Hooks run shell commands at specific points in Claude Code's lifecycle. They're how you log every tool call, auto-format on save, and block edits to protected directories, all without touching Claude's instructions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
