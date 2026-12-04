# 1.5 — Authoring effective Skills

- **Source:** https://anthropic-partners.skilljar.com/extensibility-course/486609

---

HERO

LESSON 5 OF 8 · EXTENSIBILITY

## A developer built a Skill. Claude never loads it.

By the end of this lesson you can author a Skill that Claude correctly invokes, that doesn't over-load context, and that the client's team can maintain after the engagement ends.

SECTION 1: The description as trigger

The most important line you'll write

## The description is the trigger. Everything else is secondary

The scenario is common: a developer builds a well-structured Skill, commits it to the repo, and Claude never loads it. The instructions are fine. The description isn't.

Claude reads the `description` field in the SKILL.md frontmatter to decide whether a Skill is relevant to the current task, before loading any instructions. A vague description means Claude doesn't know when to load it. An over-broad description means Claude loads it on every task and creates context overhead.

Vague: won't trigger reliably

description: Apply PR format

Claude doesn't know when "PR format" applies. This won't load on PR creation tasks because there's no explicit trigger condition.

Precise: triggers correctly

description: Apply the client's internal PR description format when creating or reviewing pull request descriptions. Includes required fields: summary, testing plan, reviewer checklist, and linked ticket.

The trigger condition is explicit. Claude knows when to load this, and what it will find when it does.

Three rules for a description that works:

01

Name the trigger condition

"When creating or reviewing pull request descriptions" : be explicit, not implied.

02

Name the output or context

"PR description format": what does the Skill produce or apply? Claude needs to match this against the task.

03

Mention key materials

"Includes required fields: summary, testing plan, reviewer checklist". Distinctiveness helps Claude choose between multiple similar Skills.

SECTION 2: Five best practices

Authoring principles

## Practices that separate Skills that last from ones that drift

From the Skills Workshop. These aren't guidelines. They're the difference between a Skill the team maintains and one they quietly stop using.

Keep it focused

One Skill per workflow. Don't bundle coding standards, PR format, and security review into one file. Focused Skills load precisely; bundled ones load when only one part is needed.

Start simple

Core guidance first. Expand based on real usage. The gaps that show up in practice are better guides than the gaps you anticipate.

Use examples

One worked example beats three paragraphs of rules. Show Claude what good output looks like. Don't just describe it.

Test incrementally

Test after each change. Don't build a complex multi-file Skill without verifying the simple version first. A Skill that fails silently is worse than no Skill.

Version your Skills

Client standards change. When the client's PR template changes, the Skill needs to change. Treat Skills like code. They belong in version control with the same rigour as production code.

SECTION 3: Worked construction

Worked example

## Building a TypeScript API documentation Skill from scratch

A concrete walkthrough of the five-step authoring process for a Knowledge Skill. You'll use this pattern on most GSI engagements.

**Step 1: Identify the trigger** When does this Skill activate? Be specific: "When writing or reviewing TypeScript function signatures, API endpoints, or service interface documentation."

**Step 2: Write the description**

`description: Apply the client's TypeScript documentation standard when writing or reviewing function signatures, API endpoints, or service interfaces. Includes JSDoc format, required fields, and example patterns.`

**Step 3: Write the SKILL.md core** State the format. Show one complete example. List required fields. Link to the reference file rather than embedding it.

SKILL.md structure

`--- name: TypeScript API Documentation Standard description: Apply the client's TypeScript documentation standard... --- ## Format All functions and endpoints must use JSDoc with the following required fields: @param, @returns, @throws, @example. ## Example [One complete compliant function signature with JSDoc block] ## Required fields [List of fields and their formats] Read ./spec-template.yaml for the full endpoint schema.`

**Step 4: Bundle the reference file**

`api-docs-skill/ ├── SKILL.md └── spec-template.yaml ← full schema, loaded on demand`

**Step 5: Test** Request "Document this endpoint" and verify: Did Claude load the Skill? Does the output match the standard? Fix the description if Claude didn't load it. Fix an instruction if Claude loaded it but produced the wrong output.

The skill creator shortcut

Prompt Claude: **"Build a Skill for [task]. Here are 5 examples."** Claude generates the folder structure, SKILL.md, and example files. Start here for Knowledge Skills. It's faster than writing from scratch and the description will reflect how Claude actually interprets the task.

INTERACTION: Description authoring

Check your understanding

## Which description actually triggers the Skill?

A developer asks Claude to 'document this endpoint.' The Skill should load, but only if the description tells Claude when to use it.

Decision · Description design

Which description is more likely to trigger the correct Skill when a developer says 'document this endpoint'?

A

description: Documents API endpoints and function signatures using JSDoc format with required fields and example patterns. Use when a developer asks Claude to document code.

B

description: Help with API documentation

C

description: Apply the client's TypeScript documentation standard when writing or reviewing function signatures, API endpoints, or service interfaces. Includes JSDoc format, required fields, and example patterns.

**C is correct.** Three elements make this description effective: the trigger condition ('when writing or reviewing function signatures, API endpoints, or service interfaces'), the output format ('JSDoc format, required fields'), and a distinctive marker ('the client's TypeScript documentation standard'). Claude uses all three to determine relevance before loading the full SKILL.md. **A** has the right structure — trigger condition, format, examples — but no distinctive marker. If the client has two documentation Skills (one for TypeScript, one for OpenAPI), Claude can't tell them apart. The description needs to name what makes this Skill different from others that cover similar ground. **B** is too vague to trigger reliably. It could match almost any documentation request and gives Claude no basis for choosing this Skill over a general one.

INTERACTION: Decision

Engagement scenario

## A Skill that's mostly working, consistently wrong on one thing

The team has been using the Skill for two weeks. The feedback is specific and actionable.

Decision · Skill authoring

You've built a Skill for the client's incident post-mortem format. The team has used it for two weeks. Feedback: "Claude keeps adding a 'lessons learned' section even in minor incidents. We only use that for P1/P2." Which fix is right?

A · Add a targeted rule to SKILL.md

"Only include the lessons learned section for P1 and P2 severity incidents."

B · Remove the Skill and go back to manual prompting

The team has a working process without it; the Skill is causing more problems than it solves.

C · Add more examples of minor incident post-mortems

More examples should help Claude understand what minor incidents look like and stop adding the section.

**A is correct.** Skills behave like staff — they follow the instructions they've been given. The fix for consistent wrong behaviour is a specific, explicit rule: "Only include the Lessons Learned section for P1 and P2 incidents." One sentence closes the gap. **B:** Removing the Skill discards two weeks of adoption for a problem a single sentence fixes. The Skill is working; one instruction is missing. **C:** Adding examples of minor incidents gives Claude more examples of something it's already doing wrong. Claude applies explicit written constraints first — it doesn't infer behavioural rules from example patterns alone. Name the constraint directly.

Course artifact · Lesson 5 contribution

Activation plugin

Sample Skill

1

Author a `SKILL.md` for one pattern your client team uses consistently — code review, test generation, or documentation. Follow the description-first structure from this lesson.

2

Test it locally: open a Claude session in the repo and verify the Skill loads. The description should trigger it on the right tasks without over-triggering on unrelated ones.

3

This file becomes the `skills/` component of the activation plugin you will package in Lesson 5.8.

LESSON CLOSE

The Skill you authored here: `SKILL.md` and any bundled reference files. This is the `skills/` component of the activation plugin you'll package in Lesson 5.8.

LESSON 5 OF 8 COMPLETE Skills authored. *Now automate the guardrails.* A well-authored Skill has a **precise description** that triggers on exactly the right tasks, focused instructions with one worked example, and linked reference files for the detail Claude only needs occasionally. UP NEXT · LESSON 6 Hooks: automating guardrails and workflows Hooks run shell commands at specific points in Claude Code's lifecycle. They're how you log every tool call, auto-format on save, and block edits to protected directories, all without touching Claude's instructions.
