# 1.8 — Plugin marketplaces and dependency versioning
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486612
- **Bản tiếng Anh nguyên gốc:** [`08-plugin-marketplaces-and-dependency-versioning.en.md`](./08-plugin-marketplaces-and-dependency-versioning.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 8 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 30. What survives after you leave?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can evaluate which activation artifacts belong in the team plugin, make the Day 28 bundling call with a defensible rationale, and hand off a versioned plugin the client's CoE can maintain after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: What a plugin is

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Concept

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A plugin is everything you've built, bundled into one installable unit
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You've built Skills, configured hooks, set up MCP servers, and defined subagent specs. A plugin is the mechanism that keeps all of it together and distributable after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A plugin is a folder with a `plugin.json` manifest and the full set of Claude Code extensions it provides. The developer installs it with one command and gets everything the plugin contains (Skills, hooks, MCP configs, slash commands, subagent specs) without installing each component separately. After install, verify that each component loads and functions as expected — MCP auth issues, hook permission errors, and plugin conflicts can prevent individual components from activating.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Plugin directory structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `my-plugin/ ├── .claude-plugin/ │ └── plugin.json ← required: plugin manifest ├── commands/ ← custom slash commands │ └── code-review.md ├── agents/ ← subagent specs │ └── security-auditor.md ├── skills/ ← Skills │ └── coding-standards/ │ └── SKILL.md ├── hooks/ ← hook configuration │ └── hooks.json └── .mcp.json ← MCP server definitions`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> plugin.json — plugin manifest

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `{ "name": "finserv-activation", "version": "1.0.0", "description": "Claude Code activation plugin for FinServ Corp engineering team" }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Install commands

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Install a specific plugin /plugin install @org/plugin-name # Browse available plugins /plugin browse # Update an installed plugin /plugin update @org/plugin-name`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: Day 30 packaging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Worked example

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Day 30 packaging exercise: what to bundle and what to leave out
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You're wrapping a four-week activation with a 12-person engineering team at a financial services client. The Activation Plan calls for a Week 4 packaging decision: which skills, MCP configs, hooks, subagents, and slash commands built during the activation should bundle into the team plugin?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Not everything belongs in the plugin. A component that worked for one developer's workflow isn't ready for 12. Apply this fitness test for each component before bundling:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Component | Bundle if... |
> | --- | --- |
> | Skill | Used by at least two team members and proven in practice during the activation |
> | MCP config | Approved by the client's security team and has a stable, tested connection |
> | Hook | Working, tested, and adds value for the whole team, not just one developer's workflow |
> | Subagent | Proven in at least one real engagement scenario during the activation |
> | Slash command | A frequently used prompt pattern the team wants to preserve, not a one-off experiment |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CoE conversation to have before Day 27

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The plugin needs somewhere to live after the engagement ends. That means an enterprise marketplace or a shared registry the CoE owns. **Don't wait until Day 30 to have this conversation**. If the marketplace doesn't exist, setting it up takes time. Raise it at the Week 3 CoE touchpoint.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Enterprise marketplace

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Distribution model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Team plugin vs enterprise marketplace: two distribution scopes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The separation matters for governance. Different owners, different release cadences, different audiences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Team plugin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Team-specific, team-owned

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skills and hooks specific to this team's workflow. Installed from a shared registry the CoE manages. Developers on this team install it; no one else needs it. The team can iterate on it without a CoE release cycle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise marketplace

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Org-wide, CoE-governed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Approved MCP configurations, security hooks, and compliance Skills that apply to all developers. CoE verifies and publishes. Stricter release cycle: changes go through the approval workflow before pushing to the whole org.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The architecture mirrors how good organisations manage shared infrastructure: a governance layer (CoE plugin) and a team layer (team plugin), each with its own release cadence and owner. One mega-plugin couples the two; a change to any component requires a full CoE release.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the enterprise marketplace has an approved plugin, the CoE can connect it to RBAC and SCIM group assignment in the Admin Console. The workflow is three steps: create and approve the plugin, publish it to the marketplace, assign it to the relevant SCIM groups. From that point, any developer provisioned into those groups receives the approved configuration automatically — no manual install, no shadow tooling, no gap between access and setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Day 1 governance pitch

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a client's CISO asks how they maintain control as Claude Code scales across teams, this is the answer: **your security team approves the plugin, your IT team assigns it to the right SCIM groups, and every new developer inherits the approved configuration on their first day.** Access to the tool and access to the governed configuration arrive together. That's the model — not policy documents and a hope that developers comply.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Versioning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dependency versioning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Plugin versioning: what to tell the CoE about keeping things stable
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The plugin delivers a known-good configuration. Versioning is what keeps it known-good after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `plugin.json` manifest supports versioning. Three practices to establish with the CoE at Day 30:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **1. Pin MCP server versions.** MCP servers update independently, so an upstream change to a tool's input schema can break a workflow the team relies on. Pin versions in the manifest and let the CoE test and promote new versions deliberately.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **2. Version the plugin itself.** When the CoE releases a new version, developers run `/plugin update`, and the version number tells support exactly which configuration a team is running.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **3. Document the Day 30 package.** Record what's in the plugin, which version of each MCP server is bundled, and who owns it. This is the handoff document. The CoE takes it from you; without it, the plugin is a black box that nobody knows how to maintain.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two statements to check your read on these boundaries before the scenario.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CHECK UNDERSTANDING: T/F

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Plugin architecture: two statements
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Activity · True or false? Select an answer for each statement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A team plugin and a CoE plugin should share a release cadence because they're distributed as a bundle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. They have separate owners and independent release cadences. The CoE governs what it owns — org-wide approved MCP configs, security hooks, compliance Skills. The team iterates on what it owns — team-specific Skills, commands, and local hooks. Coupling them to the same release cycle defeats the separation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An MCP server config that the security team hasn't reviewed can be bundled in the team plugin as long as it's labelled "experimental".

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. Only approved, stable MCP configs should be bundled. An "experimental" label doesn't substitute for security review — it just documents that the team knows it's unreviewed. When the plugin is distributed, developers assume bundled components are safe to use. Unapproved servers bypass the governance model the client's CISO just endorsed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Both answered.** Team and CoE plugins are separate by design: independent owners, independent cadences. Bundled components earn their place through the fitness table — security approval is not optional, and "experimental" is not a workaround.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 28 packaging review: what goes in the plugin?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You're with the client's CoE. You have five components to evaluate. Three clear calls, two judgment calls — apply the fitness table.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Plugin packaging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 28. Activation review. You have: a security-auditor subagent (proven across 3 sprints), an API documentation Skill (used by 8 of 10 engineers), an ISO 20022 Skill (used by 2 engineers, still in testing), a logging hook (tested, working), and a Jira MCP config (IT-approved last week). What goes in the team plugin?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Everything

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It was all built during the activation and should be preserved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Skill and hook only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCPs and subagents add maintenance complexity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Security auditor, API docs Skill, logging hook, Jira MCP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bundle what's proven and approved. Leave the ISO 20022 Skill in a development branch until it meets the team threshold.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** The security auditor is proven across 3 sprints, the API docs Skill is used by 8 of 10 engineers, the logging hook is tested and working, and the Jira MCP is IT-approved — all four pass the fitness table. The ISO 20022 Skill is borderline (2 of 10, still testing) — leave it in a dev branch, revisit in the next sprint, and add it when it's ready. Option A bundles an untested component every developer receives on install. Option B avoids MCPs and subagents on principle — that's a preference, not a governance decision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Walkthrough

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Build your activation plugin
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Everything built in Lessons 5.1–5.7 goes into one installable plugin. This is the artifact you hand off to the client's CoE on Day 30.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create the plugin directory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Make a `<client-name>-activation/` directory. Inside it: `.claude-plugin/plugin.json` (the manifest), `skills/`, `hooks/`, `agents/`, and `.mcp.json`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Copy your components in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Copy the `SKILL.md` from Lesson 5.5 into `skills/<skill-name>/`. Copy the `hooks.json` from Lesson 5.6 into `hooks/`. Copy the subagent spec from Lesson 5.7 into `agents/`. Add the `.mcp.json` from Lesson 5.1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the plugin.json manifest

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Define the plugin name, version, and description. These are the three required fields. Pin the MCP server versions you bundled so the CoE controls when updates are promoted.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Install and verify

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run `/plugin install ./<client-name>-activation/`. Verify the Skill loads, the hook fires, and the MCP server connects.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can now connect, govern, bridge, extend, automate, orchestrate, and package — everything the client's team needs to keep using Claude Code after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activation plugin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sample Skill plus working hook script

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bundle your `SKILL.md` from Lesson 5.5 and your `hooks.json` from Lesson 5.6 into the plugin directory structure from this lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Commit the completed plugin to the cohort repo. This is the artifact you hand off to the client's CoE on Day 30 — everything the team needs to keep using Claude Code after the engagement ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is the artifact your client's CoE inherits. Everything they need to keep Claude Code running after you leave is in this directory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try this

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before you leave this course, build one working Skill and one working hook against your local Claude Code install. Connect one approved MCP server. These three components — a Skill that runs, a hook that fires, and an MCP connection that holds — are your proof of readiness. If you can build and test all three independently, you can guide a client team through the same setup on an engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> COURSE CLOSE EXTENSIBILITY COMPLETE You can now extend Claude Code for *any client environment.* Eight lessons. One outcome: the skills to connect Claude Code to client systems, govern what it can reach, package reusable expertise, automate guardrails, orchestrate parallel work, and **deliver it all as a versioned plugin that survives the engagement**. NEXT COURSE Security and governance Course 6 covers the security and governance controls that underpin every Claude Code deployment: authentication, access management, audit logging, data residency, and the compliance posture you'll need to defend in client security reviews.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
