# 1.4 — Skills: packaging reusable task expertise

- **Source:** https://anthropic-partners.skilljar.com/extensibility-course/486608

---

HERO

LESSON 4 OF 8 · EXTENSIBILITY

## The client's standards live in a document nobody reads.

By the end of this lesson you can explain what a Skill is, describe how Claude discovers and loads one, and identify three types of Skill opportunity on an activation engagement.

SECTION 1: What a Skill is

Concept

## A Skill is expertise Claude can discover and load only when it's relevant

Three weeks into an activation, the engineering team wants Claude Code to follow their internal API documentation standard every session. Without a Skill, Claude forgets what happens between sessions. With one, it never has to be told again.

A Skill is a folder of files — instructions, scripts, templates — that gives Claude a specific, reusable capability. The critical property: Claude loads a Skill **only when it's relevant to the current task**. A Skill that isn't needed for the current session adds no overhead. It simply isn't loaded.

Two categories cover most activation use cases:

Capability Skills

Things Claude can't do well without specialised instructions: generating Office files in the client's format, complex PDF layouts, applying proprietary output templates. A PDF generation Skill doesn't load when a developer is writing tests — it activates when Claude is asked to produce a formatted document.

Knowledge Skills

Organisation-specific workflows and standards: coding conventions, compliance language, PR description requirements, incident post-mortem format, brand guidelines. If you've ever watched a team ignore a standard because nobody had time to look it up, this is what solves it — the standard lives exactly where Claude can find it, and activates when someone writes a function signature.

The pattern that makes Skills valuable

A Skill turns a **document nobody reads consistently** into something Claude applies automatically. The client's TypeScript standard, their PR template, their security review checklist. These exist. They're just not in Claude's context. A Skill puts them there.

SECTION 2: Anatomy

Structure

## Skill anatomy: a folder, a SKILL.md, and optionally bundled files

The minimum viable Skill is a single file. Real engagement Skills usually bundle a few more.

Minimum structure

`my-skill/ └── SKILL.md ← required`

The `SKILL.md` has two parts: YAML frontmatter (the metadata Claude reads first) and the body (the instructions Claude loads if the Skill is relevant).

SKILL.md structure

`--- name: API Documentation Standards description: Apply client's internal REST API documentation format when writing or reviewing any endpoint specification --- ## Overview [Instructions Claude follows when this skill loads] ## Format Requirements [Specifics: header format, field definitions, required fields] ## Example [One worked example of a compliant spec] Read ./endpoint-template.yaml for the full schema`

For comprehensive reference material, bundle it in linked files. Claude only reads them when needed, not on every task:

Richer structure with bundled resources

`api-docs-skill/ ├── SKILL.md ├── endpoint-template.yaml ← loaded on demand ├── example-spec.yaml ← loaded on demand └── apply_template.py ← run if needed`

SECTION 3: Progressive disclosure

Mechanics

## Progressive disclosure: how Claude decides which Skills to load

Claude doesn't load everything. It works through three steps before touching a Skill's content.

| Step | What Claude sees | Result |
| --- | --- | --- |
| Step 1: Scan | Skill name + description only | Decides: relevant to this task? |
| Step 2: Load | Full SKILL.md body | Reads instructions and examples |
| Step 3: Fetch | Linked bundled files (if needed) | Accesses templates, specs, scripts |

This is why the `description` field is the most important line you'll write. If it doesn't accurately describe when to use the Skill, Claude won't load it when it should, or will load it when it shouldn't.

The practical implication for engagement work: a Skills library of 10–20 specialist Skills doesn't degrade performance on every task. The overhead is proportional to relevance, not to the number of Skills installed.

Contextual loading is the default, but it's not the only path. Users can also invoke a Skill directly by name (e.g. `/skill-name`) or reference it explicitly in their instructions to force it into context regardless of Claude's relevance assessment.

SECTION 4: Three patterns

Engagement application

## Three Skill opportunities in a 30-day activation

The pre-kickoff discovery checklist asks you to inventory what Skills, MCPs, and plugins the client already has. What you don't find in that inventory, you build. These three patterns cover most of what you'll build.

Pattern 1: Refined through experience

Repeated tasks with established quality standards: code review format, incident post-mortem, PR description requirements. The client's team already knows what good looks like. Package it.

Pattern 2: Quality depends on materials

Tasks where Claude needs reference material to do the work well: API spec format, regulatory compliance language, internal service catalogue, data model conventions. Bundle the reference; Claude reads it when needed.

Pattern 3: Capability gap

Something Claude can't do well without specialised instructions: generating documents in a client-specific format, applying a proprietary schema, running a custom validation step. A Capability Skill with bundled scripts and templates closes the gap.

**When to build vs when to install:** The Activation Plan places the skills inventory at pre-kickoff and the depth work on Week 2. By Week 4, the Skills you've built get packaged into the team plugin. Don't build Skills from scratch if the client or Anthropic's marketplace already has one. Check first.

SECTION: Worked Example

Worked example

## One client, three Skill opportunities — spotted in Week 2

A UK financial services firm, 50-person engineering team. Week 2 of a 30-day activation. Three observations, three patterns, three builds.

Situation 1 — Pattern 1

Every morning, two senior engineers write post-incident reports in the format the firm's risk committee requires. Junior engineers copy it imperfectly. Claude has been writing the reports but produces inconsistent severity classifications. **Pattern 1.** Build a Skill that encodes the severity rubric and the required fields. The inconsistency stops at the source.

Situation 2 — Pattern 2

The firm's compliance team has a 90-page API security checklist. Developers validate every new endpoint against it; whoever reviews pastes the relevant sections manually each time. **Pattern 2.** Bundle the checklist as a reference file in the Skill. It loads when Claude is asked to review an endpoint. No more manual paste.

Situation 3 — Pattern 3

The firm uses ISO 20022 XML for payment messages. When developers ask Claude to write a payment handler, it invents field names that fail the schema. **Pattern 3.** Build a Skill that gives Claude the schema, required fields, and a worked example. Claude can't guess this format; it needs the Skill to do the work correctly.

INTERACTION: True/False

Check your understanding

## True or false?

Mark each statement True or False

Claude loads every installed Skill's full SKILL.md into context on every task.

True False

**False.** Progressive disclosure means Claude reads only the description at first. It loads the full SKILL.md only when the Skill is relevant to the current task. A library of 20 Skills doesn't add overhead to every session.

A Skill can include executable scripts that Claude runs as part of the workflow.

True False

**True.** Skills can bundle Python scripts, shell scripts, or any other executable. The SKILL.md instructs Claude when and how to use them. This is the mechanism for Capability Skills: generating complex documents, applying proprietary transformations, running custom validators.

The description field in the YAML frontmatter is cosmetic. Claude doesn't use it to decide whether to load the Skill.

True False

**False.** The description is the trigger. Claude reads descriptions to decide which Skills are relevant before loading anything else. A vague description means Claude won't load the Skill when it should. Writing the description is the most important authoring decision in any Skill.

**All three correct.** The progressive disclosure model shapes every Skill you build and every Skills library you help a client design. Description quality isn't a polish step — it's the mechanism that determines whether a Skill gets used at all.

INTERACTION: Scenario 1

Engagement scenario

## When the catalogue lives in someone's clipboard

During discovery at a financial services client, you observe that three developers all paste the same 60-page internal service catalogue into their Claude sessions. Each person maintains their own trimmed copy. The versions are starting to drift.

Scenario · Pattern identification

Which Skill pattern does this represent?

A

Pattern 1 — The team writes service documentation inconsistently and needs a standard format

B

Pattern 2 — Reference material exists but isn't reaching Claude reliably

C

Pattern 3 — Claude doesn't know the client's service architecture and needs it built from scratch

**B is correct.** The catalogue exists and is being used — the problem is reliability. Developers maintain personal copies that are drifting apart, and the paste step gets skipped under deadline pressure. A Skill that bundles the canonical catalogue means it loads on demand, from a single source. **A:** The symptom isn't inconsistent writing — it's inconsistent access to materials. Pattern 1 applies when an established quality standard isn't being applied uniformly. Here the materials exist; they just aren't reaching Claude reliably. **C:** Claude doesn't need to be taught the service architecture from scratch. The catalogue already exists. Pattern 3 applies when Claude is missing knowledge that no existing document captures.

INTERACTION: Scenario 2

Engagement scenario

## The post-mortem that scores severity differently every time

A senior engineer pulls you aside during the pilot. "Claude writes good post-mortems, but severity assessments are all over the place. Two engineers ran the same incident through Claude last week and got P2 and P4." The team has a severity rubric in their internal runbook.

Scenario · Pattern identification

Which Skill pattern does this represent?

A

Pattern 1 — Repeated task with an established quality standard, but inconsistent output across the team

B

Pattern 2 — The rubric is in the runbook; bundle it as a reference file so Claude can access it

C

Pattern 3 — Severity assessment requires domain knowledge about this client's infrastructure that Claude doesn't have

**A is correct.** All three Pattern 1 signals are present: the team runs this task repeatedly, there's an established standard (the severity rubric), and output varies across engineers. A Skill that encodes the rubric means Claude applies the same criteria every time, regardless of who's running it. **B:** Bundling the runbook as a reference file still leaves Claude to interpret severity from prose — the variation continues. Pattern 2 solves a loading problem; Pattern 1 solves a consistency problem. The fix here is encoding the rubric as instructions, not just making it accessible. **C:** Claude can write post-mortems — the problem isn't missing domain knowledge. The variation tells you a standard exists but isn't being applied consistently. If Claude couldn't write post-mortems at all, that would be Pattern 3.

INTERACTION: Scenario 3

Engagement scenario

## The schema Claude has never seen

A financial services client wants to use Claude to generate ISO 20022 XML payment messages. Developers test it during the pilot. Claude produces well-structured XML — but the field names are wrong, required nested elements are missing, and every test fails schema validation.

Scenario · Pattern identification

Which Skill pattern does this represent?

A

Pattern 1 — The team generates payment messages inconsistently; a shared standard would fix it

B

Pattern 2 — The ISO 20022 spec exists; bundle it as a reference file so Claude can look it up

C

Pattern 3 — Claude doesn't know this format and needs to be taught the schema, required fields, and a worked example

**C is correct.** Claude is generating plausible-looking XML but failing against the schema — which means it's working from general XML knowledge, not the actual spec. ISO 20022 has hundreds of message types with specific field names, cardinality rules, and namespace requirements Claude wasn't trained on. A Skill gives Claude the schema, required fields, and a complete worked example. **A:** The problem isn't inconsistency — the output is consistently wrong. Pattern 1 applies when Claude can do the task but quality varies. Here, every test fails. That's a capability gap, not a consistency problem. **B:** A reference file containing the spec would help, but Pattern 2 alone isn't enough. Claude can't navigate a 200-page XML spec to find the right fields on demand. A Pattern 3 Skill goes further: it gives Claude the specific schema, annotated field requirements, and a complete worked example — the equivalent of briefing an engineer who has never seen this format before.

The Skill opportunities you identified here define what goes into the plugin's `skills/` directory — one per pattern, scoped to the client team. Each one gets authored in Lesson 5.5.

LESSON CLOSE LESSON 4 OF 8 COMPLETE You know what a Skill is. *Now learn to write one that works.* A Skill is only as good as its description. The progressive disclosure model means Claude won't burden every session with content it doesn't need, but only if the description is **precise enough to trigger on the right tasks**. UP NEXT · LESSON 5 Authoring effective Skills The mechanics are simple. The craft is in the description and the instruction structure. Lesson 5.5 walks through the authoring decisions that make the difference between a Skill Claude uses and one it ignores.
